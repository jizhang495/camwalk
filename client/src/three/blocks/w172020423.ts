import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panes, pipe, plot, rect, side, sides, type Plot } from '../regional/fitzroyParts'
import { facing, glazing, level, light, type Hole } from '../regional/fitzroySouthParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { metalRow } from '../regional/paradisePlan'
import { at, cover, front, main, otherWalls, pave, returns, sash, small, wall } from '../regional/paradiseParts'
import type { BuildingDetail } from './types'

// 80 to 86 Paradise Street, four town houses of the 2010s in a stepped row:
// buff brick fins, grey zinc between them with tall box windows, the east house
// in glass, and open car ports below.
// Planning report on the Grafton Centre, 2023, photograph of the south front.
// Its licence is not free, so it serves only as evidence.
// https://www.geograph.org.uk/photo/7638884 (28 October 2023) shows the street.
// The rear and the east wall are estimates. Heights follow the 2019 survey.
const brick = 'gault:#d3b68c',
  zinc = 'enamel:#b4babc',
  seam = 'enamel:#8f9699',
  box = 'enamel:#848b8f',
  frame = 'enamel:#7b8387',
  dark = 'metal:#53595b',
  glass = 'glass:#7f909b',
  green = 'glass:#55706a'
const { fins, fin, back, low } = metalRow
/** Front of the zinc or glass of each house. */
const lines = [-2.06, -1.5, 0.1, 0.72]
const eaves = [8.75, 8.85, 9, 9.1]

/** Tall box window: two lights, a pale panel, two higher lights and a low pane, in a deep zinc frame. */
function tower(k: Kit, x: number, z: number) {
  const [w, out] = [1.55, 0.42],
    [b, t] = [3.75, 8.45]
  // Its back stands inside the zinc.
  k.at(x, 0, z - 0.02, 0, () => {
    for (const s of sides) k.box(s * (w / 2 + 0.05), (b + t) / 2, out / 2, 0.12, t - b, out, box)
    k.box(0, t + 0.05, out / 2, w + 0.22, 0.12, out + 0.04, box)
    k.box(0, b - 0.06, out / 2, w + 0.22, 0.14, out + 0.04, box)
    const at = out - 0.12
    panes(k, 0, 7.78, at, w, 1.24, 2, 1, frame, { glass, stile: 0.08, bar: 0.1 })
    k.box(0, 6.72, at, w, 0.86, 0.06, 'enamel:#a2acb0')
    k.box(0, 6.72, at + 0.035, 0.04, 0.86, 0.03, frame)
    panes(k, 0, 5.5, at, w, 1.56, 2, 1, frame, { glass, stile: 0.08, bar: 0.1 })
    panes(k, 0, 4.24, at, w, 0.9, 1, 1, frame, { glass, stile: 0.08 })
  })
}

/** Zinc between the fins, in wide sheets. */
function zincFront(k: Kit, l: number, r: number, t: number) {
  plate(k, rect(l, low, r, t), [], zinc)
  for (const y of [4.1, 5.6, 7.1]) k.box((l + r) / 2, y, 0.004, r - l, 0.02, 0.012, seam)
  for (const x of [l + (r - l) * 0.24, r - 0.35]) k.box(x, (low + t) / 2, 0.004, 0.02, t - low, 0.012, seam)
}

function street(k: Kit, p: Plot) {
  const { base } = p
  for (let i = 0; i < 4; i++) {
    const l = fins[i][1],
      r = fins[i + 1][0],
      d = lines[i]
    k.at(0, 0, -d, 0, () => {
      if (i < 3) {
        zincFront(k, l, r, eaves[i] + 0.3)
        tower(k, l + (r - l) * 0.56, 0)
      } else {
        k.at(l, 0, 0, 0, () => glazing(k, r - l, [low, 3.5, 4.6, 5.7, 5.95, 7.1, 8.2, 9.2], 3, frame, { glass: green, bar: 0.08, back: 'matte:#4c5654' }))
      }
      k.box((l + r) / 2, low + 0.02, -0.08, r - l, 0.12, 0.22, box)
    })
  }
  // Brick fins from the pavement to the eaves.
  fins.forEach(([l, r, d], i) => {
    const t = eaves[Math.min(3, i)] + 0.05
    k.at((l + r) / 2, 0, -d, 0, () => {
      k.box(0, (base + t) / 2, -fin / 2, r - l, t - base, fin, small(brick))
    })
  })
  // Street sign of the row on the second fin.
  k.at(-3.98, 0, 2.42, 0, () => {
    k.sign(0, p.grade(-4) + 2.35, 0.012, 0.4, 0.3, '80–86', '#eceeea', '#2f3434', 0, { height: 0.5, weight: 700, font: 'Arial,sans-serif', pixelsPerMetre: 500 })
  })
  pipe(k, -7.6, base, eaves[0] - 0.05, 2.55, 'metal:#a5abad')
  // Back wall of the car ports with a door to each house, and a screen of open brickwork.
  const holes: Hole[] = fins.slice(0, 4).map(([, r], i) =>
    at(r + 0.95, base, 1, 2.1 - base, (k, h) => {
      returns(k, rect(h.l, h.b, h.r, h.t), 0.1, brick)
      k.box(r + 0.95, (h.b + h.t) / 2, -0.08, 0.96, h.t - h.b, 0.05, dark)
      k.box(r + 1.2, 1.3, -0.045, 0.14, 1.1, 0.02, i % 2 ? glass : 'glass:#8fa0a4')
    })
  )
  front(k, p, -7.76, 8.36, low + 0.15, brick, holes, back)
  k.at(0, 0, -back, 0, () => {
    for (let i = 0; i < 4; i++) {
      const x = fins[i + 1][0] - 1.2
      for (let u = 0; u < 5; u++) for (let v = 0; v < 6; v++) k.box(x + (u - 2) * 0.32 + (v % 2 ? 0.16 : 0), 0.75 + v * 0.26, 0.004, 0.13, 0.13, 0.02, 'matte:#2f2c29')
    }
  })
  pave(k, [[-7.86, -2.46], [-3.76, -2.42], [-3.76, back], [-7.76, back]], 'pavers:#bcae98')
  pave(k, [[-3.76, -1.75], [0, -1.2], [0, back], [-3.76, back]], 'pavers:#bcae98')
  pave(k, [[0, 0], [3.76, 0], [3.76, back], [0, back]], 'pavers:#bcae98')
  pave(k, [[3.76, 0.63], [6.55, 0.62], [8.39, 1.86], [8.3, back], [3.76, back]], 'pavers:#bcae98')
  for (let i = 0; i < 4; i++) {
    const [l, , d] = fins[i],
      r = fins[i + 1][1]
    level(k, [[l, Math.min(d, fins[i + 1][2], lines[i])], [r, Math.min(d, fins[i + 1][2], lines[i])], [r, back], [l, back]], low, 'matte:#b9bab6')
  }
}

const model: BuildingDetail = {
  id: 'w172020423',
  name: '80–86 Paradise Street',
  view: [1040.5, -159.3, 1051.4, -171.3, 4.6],
  wall: brick,
  roof: 'metal:#7d8486',
  eaves: 8.8,
  roofRise: 2,
  mass(k, site) {
    if (site.points.length !== metalRow.count) return false
    plot(k, site, metalRow.edge, (p) => {
      const { ring: r, base } = p,
        tint = 'matte:#73797b'
      const roofs = [
          main({ s: [-7.86, -3.78], d: [-2.46, 9.75], e: eaves[0], ridge: 10.7, at: 2.2, rear: 8.5, tint, ends: [0.05, 0.02], out: 0.45 }),
          main({ s: [-3.78, -0.2], d: [-1.75, 13.6], e: eaves[1], ridge: 10.8, at: 3.4, rear: 8.8, tint, ends: [0.02, 0.02], out: 0.45 }),
          main({ s: [-0.2, 3.55], d: [0, 13.6], e: eaves[2], ridge: 10.9, at: 4.2, rear: 8.8, tint, ends: [0.02, 0.02], out: 0.45 }),
          main({ s: [3.55, 8.1], d: [0.62, 13.6], e: eaves[3], ridge: 11.1, at: 5.5, rear: 8.8, tint, ends: [0.02, 0.3], out: 0.45 }),
        ],
        yard: Vec2[] = [[-4.78, 13], [7.86, 13], r[5], [-1.46, 15.4], [-1.3, 14.2], [-4.8, 13.9]],
        strip: Vec2[] = [[-4.8, 9.7], [-3.7, 9.7], [-3.7, 13.9], [-4.82, 13.9]],
        top = cover(roofs, [{ ring: yard, h: 3.7 }, { ring: strip, h: 8.6 }])
      street(k, p)
      for (const q of roofs) q.paint(k, dark, 'metal:#8c9294', 0.12)
      for (const [ring, h] of [[yard, 3.68], [strip, 8.58]] as const) facing(k, ring.map(([s, d]): Point => [s, h, -d]), 'matte:#8a8b88', 1)
      // Party walls where one house stands higher or further forward than the next.
      for (const [x, i] of [[-3.8, 0], [-0.18, 1], [3.57, 2]] as const)
        for (const [q, s] of [[roofs[i], 0], [roofs[i + 1], 1]] as const) {
          const d0 = q.eaves[0].a[1] + 0.02,
            d1 = q.eaves[2].a[1],
            a: Vec2 = [x + (s ? 0.03 : 0), d0],
            b: Vec2 = [x + (s ? 0.03 : 0), d1]
          wall(k, s ? b : a, s ? a : b, low, (u) => q.height([x + (s ? 0.1 : -0.1), u[1]]) ?? 8.6, brick)
        }
      const tall = light({ paint: frame, jamb: brick, sill: 'metal:#8b9294', glass, deep: 0.14, stile: 0.06 }),
        window = sash({ cols: 2, rows: 1, paint: frame, glass, jamb: brick, sill: 'metal:#8b9294', stile: 0.06, bar: 0.05 })
      wall(k, [7.86, 13.55], [-4.8, 13.55], 3.4, (q) => cover(roofs, [{ ring: strip, h: 8.6 }])([q[0], 13.4]), brick, [1.6, 5, 8.6, 11.2].flatMap((x) => [at(x, 4.6, 1.5, 1.3, window), at(x, 7.1, 1.5, 1.2, window)]))
      // West wall: gate to the car port, and two slim windows high up. X runs from the back to the front.
      const gate: Hole = {
        ...at(9.6, base, 2.5, low - 0.5 - base, (k, h) => {
          returns(k, rect(h.l, h.b, h.r, h.t), 0.34, brick)
          for (let i = 0; i <= 18; i++) k.box(h.l + ((h.r - h.l) * i) / 18, (h.b + h.t) / 2 - 0.1, -0.1, 0.03, h.t - h.b - 0.2, 0.03, 'metal:#6d7476')
          for (const y of [0.25, 1.2, 2.1]) k.box(9.6, y, -0.1, 2.5, 0.05, 0.05, 'metal:#6d7476')
        }),
      }
      const east = [r[4], r[5]] as const
      otherWalls(k, p, [0, 1, 2, 3, 4, 10, 11, 12, 13, 14], top, brick, undefined, {})
      wall(k, r[10], r[11], base, top, brick, [gate, at(9.1, 4.7, 0.36, 2.1, tall), at(6.4, 7.6, 0.42, 1, tall)])
      wall(k, east[0], east[1], base, (q) => Math.max(3.7, top([q[0] - 0.4, q[1]])), brick, [at(3.6, 4.6, 0.5, 2, tall), at(7.6, 4.6, 0.9, 1.2, tall), at(7.6, 7.2, 0.9, 1.2, tall)])
      // The splayed corner is a brick pier up to the eaves.
      wall(k, r[3], r[4], base, (q) => top([Math.min(8, q[0]), q[1] + 0.1]), brick)
      side(k, east[0], east[1], (w) => pipe(k, w - 2.2, base, 8.6, 0.08, 'metal:#a5abad'))
    })
    return true
  },
}
export default model
