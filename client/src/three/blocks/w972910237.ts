import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { backFront, black, over, panes, plot, profile, rect, shop, side, sides } from '../regional/fitzroyParts'
import { pitch, plate } from '../regional/magdaleneRiver'
import { collections, works } from './fitzroyEastShops'
import { behindFitzroy } from './fitzroyNorthShops'
import type { BuildingDetail } from './types'

// 31 to 39 Fitzroy Street, about 1960: brown brick with a buff lattice.
// https://www.geograph.org.uk/photo/6912178 (13 July 2021, whole front and the east end)
// https://www.geograph.org.uk/photo/1761950 (20 March 2010)
// https://www.geograph.org.uk/photo/5937925 (12 October 2018, middle bays)
// The five windows are equally spaced: their places in the photograph of 2021
// fit that within 0.1 m. The Works retains its yellow 2021 sign.
// The date, the rear and the present boards farther east are estimates.
const brick = 'stock:#88827c',
  lattice = 'stock:#c4b09a',
  render = 'plaster:#d9d2c0',
  steel = 'metal:#8d9391',
  white = 'enamel:#eceeec',
  wood = 'matte:#5d4636'
const high = 7.6,
  floor = 3.95,
  strip = 8.1,
  low = 4.05,
  bays = 5

/** Diamonds of buff bricks, two courses to a step. */
function diamonds(k: Kit, w: number) {
  const px = w / bays / 4,
    course = 0.155,
    steps = 5,
    dx = px / 2 / steps,
    rows = Math.ceil((high - floor) / course)
  for (let row = 0; row < rows; row++) {
    const y0 = floor + row * course,
      y1 = Math.min(high, y0 + course),
      t = row % (2 * steps),
      s = t < steps ? t : 2 * steps - 1 - t
    for (let i = 0; i < bays * 4; i++)
      for (const sign of sides) {
        const x = (i + 0.5) * px + sign * (s + 0.5) * dx,
          l = Math.max(0, x - 0.095),
          r = Math.min(w, x + 0.095)
        // The two halves of a crossing lie on one spot.
        if (sign < 0 && !s) {
          plate(k, rect((i + 0.5) * px - 0.14, y0, (i + 0.5) * px + 0.14, y1), [], lattice, 0.012)
          continue
        }
        if (s) plate(k, rect(l, y0, r, y1), [], lattice, 0.012)
      }
  }
}

/** Metal box window with a curved head over a white panel. */
function box(k: Kit, x: number, grey: boolean) {
  const [w, foot, spring, rise, out] = [2.2, floor + 0.12, 6.56, 0.1, 0.36],
    mid = foot + 0.78
  const head = (z: number) => {
    const n = 8
    for (let i = 0; i < n; i++) {
      const at = (t: number) => spring + rise * (1 - (2 * t - 1) ** 2),
        [a, b] = [i / n, (i + 1) / n],
        y = (at(a) + at(b)) / 2
      k.box(
        x + ((a + b) / 2 - 0.5) * w,
        y,
        z,
        w / n + 0.02,
        0.09,
        out + 0.1,
        steel,
        0,
        0,
        Math.atan2(at(b) - at(a), w / n)
      )
    }
  }
  head(out / 2)
  for (const s of sides)
    k.box(x + s * (w / 2 - 0.03), (foot + spring) / 2, out / 2, 0.07, spring - foot, out, steel)
  k.box(x, foot, out / 2, w + 0.04, 0.09, out + 0.06, steel)
  k.box(x, (foot + mid) / 2, 0.14, w - 0.1, mid - foot, 0.2, grey ? 'enamel:#b9bdbb' : white)
  k.box(x, mid, 0.18, w - 0.1, 0.07, 0.26, steel)
  const top = spring - 0.42
  panes(k, x, (mid + top) / 2, 0.14, w - 0.12, top - mid, 2, 1, white, {
    stile: 0.06,
    bar: 0.07,
    glass: 'glass:#44525c',
  })
  k.box(x, (top + spring + rise) / 2, 0.14, w - 0.12, spring + rise - top, 0.04, 'glass:#44525c')
  k.box(x, top + 0.02, 0.18, w - 0.12, 0.06, 0.08, white)
}

const model: BuildingDetail = {
  id: 'w972910237',
  name: '31–39 Fitzroy Street',
  view: [938.5, -302.6, 945.4, -314.1, 4.6],
  wall: brick,
  roof: 'metal:#85878a',
  eaves: high,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 8) return false
    plot(k, site, 0, ({ w, ring, base, grade }) => {
      const u = w / bays
      plate(k, rect(0, floor - 0.1, w, high), [], brick)
      diamonds(k, w)
      for (let i = 0; i < bays; i++) box(k, (i + 0.5) * u, i < 2)
      k.box(w / 2, high + 0.04, -0.12, w + 0.04, 0.1, 0.42, 'metal:#c9cccb')
      // Shops under one projecting board: 31–33, 35–37 and 39.
      const edges = [0.35, 2 * u, 3.35 * u, w - 0.4],
        boards = ['enamel:#f8d20d', 'enamel:#23407c', black]
      k.box(w / 2, 3.62, -0.24, w, 0.62, 0.52, black)
      k.box(w / 2, floor - 0.03, 0.12, w + 0.1, 0.09, 0.66, steel)
      k.box(0.175, (base + 3.35) / 2, -0.25, 0.35, 3.35 - base, 0.6, 'enamel:#d5d6d2')
      k.box(w - 0.2, (base + 3.35) / 2, -0.25, 0.4, 3.35 - base, 0.6, black)
      for (let i = 0; i < 3; i++) {
        const [l, r] = [edges[i] + (i ? 0.2 : 0), edges[i + 1] - (i < 2 ? 0.2 : 0)],
          tint = i ? boards[i] : 'enamel:#33539a',
          door = i === 1 ? l + 1.5 : i ? (l + r) / 2 : r - 1.3
        if (i < 2) k.box(edges[i + 1], (base + 3.35) / 2, -0.25, 0.4, 3.35 - base, 0.6, i ? black : tint)
        shop(
          k,
          { l, r, goods: i < 2 ? 'clear' : 'home', trim: tint, door: [door, 1.7], clearDoor: i < 2 },
          grade,
          3.32,
          i * 4 + 1
        )
        if (i < 2) behindFitzroy(k, l, r, grade(door), 3.32, i ? collections : works)
        k.box((l + r) / 2, 3.6, 0.16, r - l + 0.2, 0.62, 0.3, boards[i])
      }

      // The yellow sign ends in two fans of blue dots in the July 2021 view.
      const centre = (edges[0] + edges[1] - 0.2) / 2
      k.sign(centre, 3.6, 0.323, 6.821, 0.592, 'TheWorks.co.uk', 'transparent', '#203986', 0, {
        font: 'Arial, sans-serif',
        weight: 800,
        height: 1.074,
        border: false,
        tracking: -0.032,
      })
      for (const s of sides) {
        for (let i = 0; i < 4; i++) {
          const x = centre + s * (4.776 - i * 0.226)
          for (let j = -1; j <= 1; j++) {
            const radius = 0.088 - i * 0.018
            k.cyl(x + s * j * 0.061, 3.6 + j * 0.191, 0.319, radius, radius, 0.014, '#203986', 8, Math.PI / 2)
          }
        }
      }

      // Rendered end wall over the black return, then the low range behind.
      const len = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
      const e1 = len(ring[1], ring[2])
      profile(
        k,
        ring[1],
        ring[2],
        base,
        [
          [0, high],
          [strip, high],
          [strip, low],
          [e1, low],
        ],
        render
      )
      side(k, ring[1], ring[2], (l) => {
        k.box(strip / 2, high + 0.04, -0.12, strip + 0.1, 0.1, 0.4, 'metal:#c9cccb')
        k.box(3.1, (base + 3.3) / 2, 0.02, 6.2, 3.3 - base, 0.07, black)
        k.box(3.1, 3.6, 0.1, 6.2, 0.62, 0.3, black)
        k.box(3.1, floor - 0.03, 0.14, 6.3, 0.09, 0.46, steel)
        for (const x of [1.5, 3.9]) panes(k, x, grade(w) + 1.75, 0.06, 1.9, 2.1, 2, 1, black)
        k.box((6.2 + l) / 2, (base + low) / 2, 0.03, l - 6.2, low - base, 0.08, wood)
        for (let x = 6.4; x < l; x += 0.42)
          k.box(x, (base + low) / 2, 0.075, 0.05, low - base, 0.03, 'matte:#4c392c')
        k.box((6.2 + l) / 2, low + 0.02, 0.08, l - 6.2, 0.14, 0.3, black)
        for (const x of [9.4, 13]) panes(k, x, grade(w) + 1.9, 0.08, 1.7, 1.7, 2, 1, black)
      })
      // The outline is not square, so the ends of the tall part lean with it.
      const [xl, xr] = [(ring[7][0] * strip) / ring[7][1], w + ((ring[2][0] - w) * strip) / ring[2][1]]
      pitch(
        k,
        [
          over([0, 0.1], high - 0.05),
          over([w, 0.1], high - 0.05),
          over([xr, strip], high - 0.05),
          over([xl, strip], high - 0.05),
        ],
        'metal:#85878a'
      )
      pitch(
        k,
        ring.map((q, i) => over(i < 2 ? [i ? xr : xl, strip - 0.1] : q, low - 0.05)),
        'metal:#7d8083'
      )
      side(k, [xr, strip], [xl, strip], (l) => {
        plate(k, rect(0, low - 0.1, l, high), [], brick)
        for (let i = 0; i < 6; i++) panes(k, (l * (i + 0.5)) / 6, 6, 0.02, 1.8, 1.3, 2, 1, white)
      })
      for (let i = 2; i < 8; i++) {
        // The party wall stands 2 cm inside that of 19 to 29.
        const [a, b] = [ring[i], ring[(i + 1) % 8]].map(([x, d]): Vec2 => [i === 7 ? x + 0.02 : x, d]),
          l = len(a, b)
        if (i === 7)
          profile(
            k,
            a,
            b,
            base,
            [
              [0, low],
              [l - strip, low],
              [l - strip, high],
              [l, high],
            ],
            brick
          )
        else {
          profile(
            k,
            a,
            b,
            base,
            [
              [0, low + 0.1],
              [l, low + 0.1],
            ],
            brick,
            'metal:#a3a6a5'
          )
          if (l > 5) side(k, a, b, (q) => backFront(k, q, base + 0.3, low, { every: 3.4 }))
        }
      }
      for (const [x, d] of [
        [6, 12],
        [14, 13.5],
      ])
        k.box(x, low + 0.5, -d, 2.4, 1, 1.6, 'metal:#a7abab')
    })
    return true
  },
}
export default model
