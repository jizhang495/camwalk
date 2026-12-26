import type { Vec2 } from '../../geo'
import { over, plot, profile, rect, side, sides } from '../regional/fitzroyParts'
import { pitch } from '../regional/magdaleneRiver'
import type { BuildingDetail } from './types'

// Grafton West car park: open decks at half levels. Photograph of the upper
// decks looking west, 2018, https://www.geograph.org.uk/photo/5997106:
// white parapets, a white wall between the two half levels, lamps on posts and
// brick along Salmon Lane. Deck heights are fitted to the 2022 survey and to
// the ground, which rises by three metres from Fair Street. The openings of the
// lower decks and the number of lamps are estimates, as in regional/garages.ts.
const brick = 'brick:#c9b09c',
  white = 'matte:#e6e7e3',
  cap = 'portland:#dddcd4',
  tar = 'asphalt:#a5a29d',
  line = 'matte:#dedfda',
  dark = 'matte:#1f2326',
  steel = 'metal:#a9aeae'
const south = 2.85,
  north = 1.55,
  guard = 1.02

const lerp = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

const model: BuildingDetail = {
  id: 'w3986814',
  name: 'Grafton West car park',
  view: [873, -343.4, 886, -353, 2.6],
  wall: brick,
  roof: tar,
  eaves: south,
  mass(k, site) {
    if (site.points.length !== 10) return false
    plot(k, site, 2, ({ ring, base, local }) => {
      const live = k.scope === 'district'
      // From the south-east corner: E side, four short fronts, Salmon Lane, W end, the inner corner and its W flank.
      const [a, b, c, d, e, f, g, h, i, j] = ring
      const split = lerp(b, c, 0.525)
      const wall = (p: Vec2, q: Vec2, floor: number, low: number, high: number, plain = false) => {
        const w = Math.hypot(q[0] - p[0], q[1] - p[1])
        if (w < 0.1) return
        const count = Math.max(1, Math.round(w / 6.45)),
          bay = w / count,
          head = floor - 0.5
        const holes: [number, number, number, number][] = []
        for (let n = 0; n < count; n++) {
          // The lower opening keeps a metre of wall above the higher end of its bay.
          const ground = live ? low + ((high - low) * (n + (high > low ? 1 : 0))) / count : 0,
            sill = ground + 0.95
          if (head - sill > 0.4) holes.push([n * bay + 0.22, sill, (n + 1) * bay - 0.22, head])
        }
        profile(
          k,
          p,
          q,
          base,
          [[0, floor - 0.2], [w, floor - 0.2]],
          brick,
          undefined,
          holes.map((o) => rect(...o))
        )
        side(k, p, q, () => {
          for (const [l, s, r, t] of holes) {
            const x = (l + r) / 2
            k.box(x, (s + t) / 2, -0.46, r - l, t - s, 0.04, dark)
            for (const u of [l, r]) k.box(u, (s + t) / 2, -0.22, 0.08, t - s, 0.44, brick)
            k.box(x, s - 0.03, -0.18, r - l, 0.08, 0.5, cap)
            k.box(x, t + 0.04, -0.205, r - l, 0.09, 0.44, cap)
            for (const y of [0.3, 0.6]) if (s + y < t - 0.1) k.box(x, s + y, -0.1, r - l, 0.05, 0.05, steel)
          }
          const tint = plain ? brick : white
          k.box(w / 2, floor + guard / 2 - 0.12, -0.09, w, guard + 0.24, 0.22, tint)
          k.box(w / 2, floor + guard + 0.03, -0.09, w, 0.07, 0.3, plain ? 'stone:#c9bda8' : cap)
          // Movement joints of the parapet and rainwater pipes below it.
          for (let n = 1; n < count; n++) {
            if (!plain) k.box(n * bay, floor + guard / 2 - 0.12, 0.022, 0.03, guard + 0.2, 0.01, 'matte:#8f908c')
            if (n % 3 === 1) k.cyl(n * bay, (base + floor) / 2, 0.06, 0.05, 0.05, floor - base, 'metal:#4d5254', 7)
          }
        })
      }
      // The last two numbers are the ground at both ends, above the foundation.
      wall(a, b, south, -1.12, 1.08)
      wall(b, split, south, 1.08, 0.9)
      wall(split, c, north, 0.9, 0.86)
      wall(c, d, north, 0.86, 0.82, true)
      wall(d, e, north, 0.82, 0.3, true)
      wall(e, f, north, 0.3, 0.3, true)
      wall(f, g, north, 0.3, -0.26, true)
      wall(g, h, north, -0.26, -2, true)
      wall(h, i, north, -1.9, -1.9)
      wall(i, j, north, -1.9, -1.66)
      wall(j, a, south, -1.6, -1.12)
      pitch(k, [a, b, split, j].map((p) => over(p, south)), tar)
      pitch(k, [split, c, d, e, f, g, h, i, j].map((p) => over(p, north)), tar)
      // White wall between the half levels, with the lamps along it.
      const run = Math.hypot(split[0] - j[0], split[1] - j[1])
      side(k, split, j, () => {
        const top = south + guard
        k.box(run / 2, (north + top) / 2, 0, run, top - north, 0.24, white)
        k.box(run / 2, top + 0.03, 0, run, 0.07, 0.32, cap)
        for (let n = 0; n < 5; n++) {
          const x = (run * (n + 0.5)) / 5
          k.rod(x, top, 0, x, top + 3.6, 0, 0.05, steel, 8)
          for (const s of sides) {
            k.rod(x, top + 3.55, 0, x, top + 3.6, s * 0.75, 0.03, steel, 6)
            k.box(x, top + 3.6, s * 0.95, 0.26, 0.09, 0.55, 'metal:#c4c8c8')
          }
        }
      })
      // Bays 2.4 m wide along both sides of each deck. They run square to the front.
      const bays = (p: Vec2, q: Vec2, floor: number, inward: number, long = 4.7) => {
        const w = Math.hypot(q[0] - p[0], q[1] - p[1]),
          count = Math.floor((w - 1.4) / 2.4),
          first = (w - count * 2.4) / 2
        side(k, p, q, () => {
          for (let n = 0; n <= count; n++)
            k.box(first + n * 2.4, floor + 0.02, inward * (0.25 + long / 2), 0.09, 0.012, long, line)
        })
      }
      bays(a, b, south, -1)
      bays(split, j, south, -1)
      bays(split, j, north, 1)
      bays(g, h, north, -1)
      // The west end of the lower deck stands before the inner corner.
      const inner = local([843, -371])
      k.box(inner[0], north + 0.02, -inner[1], 14, 0.012, 0.09, line)
    })
    return true
  },
}
export default model
