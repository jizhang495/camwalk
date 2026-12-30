import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  along,
  apron,
  doorway,
  elevation,
  flank,
  glazing,
  limed,
  masonry,
  opening,
  pane,
  panel,
  pendant,
  sashPaint,
  table,
  type Opening,
} from '../regional/millTenisonShops'
import { counter } from './displayJoinery'
import type { BuildingDetail } from './types'

// 88 Mill Road. A plain white-painted box with a flat roof, a glazed door on
// the splayed corner and a wide window to each road. A low painted brick range
// runs back along Tenison Road. The energy certificate gives 1983–90. Views:
// https://www.geograph.org.uk/photo/6713632 (25 December 2020)
// https://www.geograph.org.uk/photo/7169375 (26 June 2021, corner)
// https://www.geograph.org.uk/photo/7867473 (28 July 2023, Tenison Road side)
// https://www.geograph.org.uk/photo/6544144 (16 February 2019, rear range)
// The hygiene register names a new tenant from November 2025. No photograph
// shows that sign, so the boards are blank.
const high = 6.3,
  low = 3.8
// Scaled from the side windows, which match the one on the front.
const depth = 4.85
const frame = '#5d5a55',
  coping = '#c4c2ba',
  felt = 'metal:#77797b'

function lid(k: Kit, ring: Vec2[], y: number, finish = felt) {
  const [a, ...rest] = ring.map(([x, z]): [number, number, number] => [x, y, z])
  for (let i = 1; i < rest.length; i++) k.tri(a, rest[i - 1], rest[i], finish)
}

// The three openings look into one room. Set the kitchen against the skewed
// back wall. Four tables, menu boards and a drinks fridge from the 2023 visit,
// with the spit positions and equipment estimated.
// https://cambridgefoodies.me.uk/2023/11/10/gyros-hungrill-mill-road/
function kitchen(k: Kit, w: number) {
  const steel = 'metal:#aeb4b6',
    navy = '#244362'
  panel(k, 0, 1.6, 0.012, w, 3.2, '#ded9cb')
  // Offset the rotisseries towards the splay so both windows look onto
  // the grill. The left end of the wooden counter holds the takeaway bags.
  k.at(0.15, 0.025, 1.64, 0, () => counter(k, 2.9, '#98603d', '#caa775'))
  for (const x of [-0.92, -0.64]) {
    k.box(x, 1.129, 1.7, 0.235, 0.328, 0.134, '#d0a675')
    k.box(x, 1.28, 1.776, 0.239, 0.041, 0.018, '#b18655')
    panel(k, x, 1.125, 1.771, 0.095, 0.056, '#f3ead1')
  }
  k.box(0.35, 0.49, 0.36, 2.36, 0.93, 0.65, steel)
  k.box(0.35, 1.46, 0.13, 2.26, 1.01, 0.17, '#53595b')
  k.box(0.35, 2.04, 0.35, 2.46, 0.14, 0.66, steel)
  for (const x of [-0.08, 0.78]) {
    panel(k, x, 1.47, 0.22, 0.53, 0.81, 'light:#e1683f')
    k.cyl(x, 1.46, 0.46, 0.015, 0.015, 1.02, steel, 6)
    k.cyl(x, 0.98, 0.46, 0.21, 0.185, 0.05, steel, 10)
    for (let i = 0; i < 6; i++) {
      const r = 0.12 + i * 0.011
      k.cyl(x, 1.17 + i * 0.114, 0.46, r, r - 0.012, 0.114, i % 2 ? '#ac562e' : '#c67e46', 9)
    }
  }
  for (const [board, title] of ['PORTIONS', 'WRAPS', 'SKEWERS'].entries()) {
    const x = 0.35 + (board - 1) * 0.998
    k.box(x, 2.48, 0.1, 0.965, 0.62, 0.08, '#956f44')
    panel(k, x, 2.48, 0.143, 0.876, 0.549, '#222626')
    k.sign(x, 2.656, 0.151, 0.77, 0.125, title, 'transparent', '#ffdf9f', 0, {
      font: 'Georgia,serif',
      height: 0.88,
      border: false,
      pixelsPerMetre: 340,
    })
    for (let i = 0; i < 4; i++) {
      panel(k, x - 0.08, 2.55 - i * 0.082, 0.149, i % 2 ? 0.44 : 0.54, 0.016, '#eee7d5')
      panel(k, x + 0.29, 2.55 - i * 0.082, 0.149, 0.09, 0.017, '#eee7d5')
    }
  }
  k.at(2.28, 0.025, 0.36, 0, () => {
    k.box(0, 1.09, -0.17, 0.97, 2.18, 0.29, navy)
    for (const s of [-1, 1]) k.box(0.455 * s, 1.09, 0.14, 0.06, 2.18, 0.34, navy)
    k.box(0, 0.229, 0.14, 0.85, 0.458, 0.34, navy)
    for (let i = 0; i < 4; i++) panel(k, 0, 0.142 + i * 0.06, 0.316, 0.67, 0.023, '#181e24')
    k.box(0, 2.09, 0.14, 0.85, 0.18, 0.34, 'light:#d4e5ee')
    for (let i = 0; i < 4; i++) {
      const y = 0.48 + i * 0.39
      k.box(0, y, 0.13, 0.85, 0.034, 0.31, steel)
      for (let j = -2; j <= 2; j++) {
        const x = j * 0.148
        k.cyl(x, y + 0.128, 0.17, 0.045, 0.045, 0.222, ['#f59834', '#dabe4f', '#933933'][i % 3], 6)
        k.cyl(x, y + 0.267, 0.17, 0.018, 0.045, 0.056, '#dcd9b0', 6)
        panel(k, x, y + 0.14, 0.218, 0.06, 0.08, '#efe8dc')
      }
    }
    panel(k, 0, 1.03, 0.295, 0.85, 1.94, 'plateGlass:#b6ccd0')
  })
}

function dining(k: Kit) {
  for (const [x, z, yaw] of [
    [-1.24, -0.65, 0],
    [0.98, -0.65, 0],
    [-1.56, -2.12, 0.1],
    [2.38, -2.84, Math.PI / 2],
  ]) {
    pendant(k, x, z, 3.2, 0.98, '#305871')
    k.at(x, 0.025, z, yaw, () => {
      table(k, 0, 0, '#be915d', '#305871')
      // Orange soda and a folded paper napkin on the window tables.
      if (z > -1) {
        const bottle = Math.sign(x) * 0.239
        k.cyl(bottle, 0.865, -0.175, 0.035, 0.035, 0.19, '#eb8827', 8)
        k.cyl(bottle, 0.988, -0.175, 0.015, 0.035, 0.056, '#ffa43a', 8)
        k.cyl(bottle, 1.033, -0.175, 0.015, 0.015, 0.034, '#305871', 8)
        panel(k, bottle, 0.87, -0.138, 0.052, 0.075, '#f1e5c7')
        k.box(-bottle, 0.779, -0.176, 0.124, 0.018, 0.08, '#f8e8d0')
      }
      k.box(0, 0.785, 0, 0.46, 0.03, 0.26, '#544b47')
      for (const s of [-1, 1]) {
        k.cyl(s * 0.11, 0.821, 0, 0.097, 0.091, 0.042, '#efc28c', 8)
        for (let i = -1; i <= 1; i++)
          k.box(0.11 * s + i * 0.053, 0.862, 0, 0.05, 0.04, 0.12, i === 1 ? '#799544' : '#a8582e', 0, 0.1)
      }
    })
  }
}

function casement(k: Kit, o: Opening, lights: number) {
  const z = -o.depth + 0.02
  k.box(o.x, (o.sill + o.head) / 2, z, o.w, o.head - o.sill, 0.03, 'glass:#3d4a57')
  const h = o.head - o.sill
  for (let i = 0; i <= lights; i++)
    k.box(o.x + (i / lights - 0.5) * (o.w - 0.06), (o.sill + o.head) / 2, z + 0.03, 0.065, h, 0.06, sashPaint)
  for (const y of [o.sill + 0.035, o.head - 0.035]) k.box(o.x, y, z + 0.03, o.w, 0.07, 0.06, sashPaint)
  if (lights === 3) k.box(o.x, o.head - 0.38, z + 0.034, o.w / 3, 0.06, 0.06, sashPaint)
  k.box(o.x, o.sill - 0.03, 0.0, o.w + 0.08, 0.06, 0.14, '#dcdad2')
}

/** White half-glazed door under a small top light. */
function half(k: Kit, o: Opening, glass = 'glass:#56646c') {
  const bar = Math.min(o.head - 0.12, 2.12)
  doorway(k, o.x, o.w, o.head, sashPaint, { transom: bar, kick: 0.72, z: -0.05, glass })
}

const model: BuildingDetail = {
  id: 'w134951138',
  name: '88 Mill Road',
  view: [1332.8, 426, 1328.95, 432.5, 3.2],
  wall: limed,
  roof: felt,
  eaves: high,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    // Two storeys on Mill Road, then one long low room down Tenison Road.
    const right = along(p[4], p[5], depth),
      left = along(p[2], p[1], depth)
    // Openings on Tenison Road, measured from the splay.
    const wide = opening(-depth / 2 + 1.35, 1.66, 4.42, 5.8, 0.08),
      pair = opening(depth / 2 - 1.42, 0.76, 4.5, 5.72, 0.08),
      shop = opening(-depth / 2 + 1.54, 2.26, 1.0, 3.06, 0.08),
      service = opening(depth / 2 - 1.54, 0.8, 0.03, 2.7, 0.08)
    const rim = (w: number, y: number) => k.box(0, y + 0.02, -0.06, w + 0.12, 0.09, 0.3, coping)
    elevation(k, site, p[2], p[3], (w, base) => {
      const shop = opening(0.12, 3.42, 0.72, 2.92, 0.08),
        upper = opening(-0.86, 1.66, 4.42, 5.62, 0.08)
      masonry(k, w, base, high, limed, [shop, upper], '#cfccc2')
      casement(k, upper, 3)
      dining(k)
      k.at(shop.x, 0, -0.05, 0, () =>
        glazing(k, shop.w, shop.sill, shop.head, frame, {
          mullions: [-shop.w / 4, 0, shop.w / 4],
          stile: 0.045,
          rail: 0.05,
          deep: 0.07,
        })
      )
      k.box(shop.x, shop.sill - 0.03, 0.02, shop.w + 0.06, 0.06, 0.14, frame)
      k.box(0.08, 3.42, 0.035, 3.3, 0.5, 0.07, '#d9d7cf')
      k.box(0, 0.12, 0.012, w, 0.4, 0.03, '#2c2d2e')
      k.box(-w / 2 + 0.3, 2.62, 0.05, 0.2, 0.22, 0.09, '#d5a02f')
      rim(w, high)
    })
    elevation(k, site, p[3], p[4], (w, base) => {
      const door = opening(-0.08, 1.16, 0.03, 2.45, 0.12)
      masonry(k, w, base, high, limed, [door], '#cfccc2')
      doorway(k, door.x, door.w, 2.45, '#77797a', {
        leaf: '#3a3c3e',
        transom: 2.45,
        kick: 0.16,
        z: -0.07,
      })
      rim(w, high)
    })
    flank(k, site, p[4], right, high, high, limed, {
      holes: [wide, pair, shop, service],
      lining: '#cfccc2',
      paint: (w) => {
        casement(k, wide, 3)
        casement(k, pair, 2)
        k.at(shop.x, 0, -0.05, 0, () =>
          glazing(k, shop.w, shop.sill, shop.head, '#3d3a37', { stile: 0.05, rail: 0.05, deep: 0.07 })
        )
        k.box(shop.x, shop.sill - 0.03, 0.02, shop.w + 0.06, 0.06, 0.14, '#dcdad2')
        half(k, service, pane)
        // Trough lights over the two blank boards, and the alarm box.
        k.box(shop.x + 0.2, 3.92, 0.06, 1.5, 0.06, 0.12, '#e3e1da')
        k.box(w / 2 - 0.42, 2.5, 0.05, 0.2, 0.22, 0.09, '#d5a02f')
        k.box(0, 0.1, 0.012, w, 0.36, 0.03, '#2c2d2e')
        rim(w, high)
      },
    })
    flank(k, site, right, left, high, high, limed, { paint: (w) => rim(w, high) })
    flank(k, site, left, p[2], high, high, limed, { paint: (w) => rim(w, high) })
    const plan = [p[2], p[3], p[4], right, left]
    lid(k, plan, high)
    lid(k, plan, 0.025, '#897662')
    lid(k, [...plan].reverse(), 3.2, '#e1dbcb')
    elevation(k, site, left, right, (w) => kitchen(k, w))
    const rear = Math.hypot(p[5][0] - right[0], p[5][1] - right[1]),
      first = opening(-rear / 2 + 0.62, 0.84, 0.03, 2.62, 0.08),
      last = opening(rear / 2 - 0.95, 0.86, 0.03, 2.32, 0.08)
    flank(k, site, right, p[5], low, low, limed, {
      holes: [first, last],
      lining: '#cfccc2',
      paint: (w) => {
        half(k, first)
        half(k, last)
        // Bare brick infill over the far door, and a red tile coping.
        k.box(last.x, 2.58, 0.004, 1.0, 0.3, 0.012, 'stock:#b9b2a0')
        k.box(0, 0.08, 0.012, w, 0.3, 0.03, '#2c2d2e')
        k.box(0, low + 0.04, -0.06, w, 0.07, 0.3, 'stock:#c98a72')
        k.rod(2.2, 3.05, 0.02, 2.2, 3.05, 0.24, 0.02, '#d9d7cf', 6)
        k.box(2.2, 3.03, 0.3, 0.09, 0.09, 0.2, '#e3e1da')
        k.cyl(w / 2 - 0.1, 1.9, 0.06, 0.04, 0.04, 3.7, '#a9a69d', 7)
      },
    })
    flank(k, site, p[5], p[0], low, low, limed, { paint: (w) => rim(w, low) })
    // The party wall of Bacchanalia is drawn on this line, so this one stands just inside it.
    const [a, b] = [p[0], p[1]],
      span = Math.hypot(b[0] - a[0], b[1] - a[1]),
      inwards = ([x, z]: Vec2): Vec2 => [x - (0.012 * (a[1] - b[1])) / span, z - (0.012 * (b[0] - a[0])) / span]
    flank(k, site, inwards(a), inwards(b), low, low, limed, { paint: (w) => rim(w, low) })
    lid(k, [left, right, p[5], p[0], p[1]], low)
    apron(k, site, p[2], p[3], 'w1530338643', [0, 1.2])
    apron(k, site, p[3], p[4], 'w1530338643')
    apron(k, site, p[4], p[5], 'w143954797', [0.6, 0.6])
    return true
  },
}
export default model
