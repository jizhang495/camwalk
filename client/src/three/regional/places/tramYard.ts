import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { frameAt } from '../solidSpans'
import type { Place } from '../placePainters'
import { along, pave, shrub } from '../placeParts'
import { blue, gault, gaultDark, scanOf } from '../tramYardParts'
import {
  cafe,
  depot,
  doverPath,
  doverWall,
  doverWallHigh,
  gate,
  gateway,
  picnic,
  railings,
  settle,
  verandaWall,
  verandaWallHigh,
  yard,
} from '../tramYardPlan'

// The yard of the Tram Depot: worn tarmac from Dover Street to the gates on East
// Road, brick paving along the front of the pub, low walls, tables and railings.
// https://www.geograph.org.uk/photo/4372829 (16 February 2015)
// https://www.geograph.org.uk/photo/5915241 (27 August 2018)
// https://www.geograph.org.uk/photo/4982748 (12 March 2016, gates and tree)
// The places of the tables, the paving joints and the far end are estimates.
const iron = 'metal:#242424',
  brick = scanOf(gault),
  oak = 'matte:#8b6242',
  steel = 'metal:#a3a8ab'

/** Brick wall on the falling ground, with bricks on edge along the top. */
function lowWall(k: Kit, line: Vec2[], high: number, cap: string, deep = 0.22) {
  along(k, line, 2.4, (size) => {
    k.box(0, high / 2 - 0.12, 0, size + 0.01, high + 0.08, deep, brick)
    k.box(0, high - 0.04, 0, size + 0.02, 0.1, deep + 0.03, cap)
  })
}

/** Table with a bench on each side, along X. */
function table(k: Kit) {
  for (const z of [-0.24, -0.08, 0.08, 0.24]) k.box(0, 0.74, z, 1.6, 0.04, 0.145, oak)
  for (const s of [-1, 1]) {
    for (const z of [0.62, 0.74]) k.box(0, 0.44, s * z, 1.6, 0.04, 0.115, oak)
    k.box(s * 0.55, 0.37, 0, 0.05, 0.09, 1.5, oak)
    k.box(s * 0.55, 0.68, 0, 0.05, 0.08, 0.66, oak)
    for (const t of [-1, 1]) k.box(s * 0.55, 0.36, t * 0.36, 0.05, 0.82, 0.09, oak, t * -0.42)
  }
}

function* paint(k: Kit) {
  pave(k, yard, -0.02, 'asphalt:#a79f94')
  // The corner before Anastasia House, up to the mapped footways.
  pave(k, doverPath, 0.03, 'flags:#b5afa6')
  yield
  // Brick paving under the veranda and before the doors, grey flags at the gates.
  const strip = (points: Vec2[], finish: string) => pave(k, points.map(depot.map), -0.008, finish)
  strip(
    [
      [0.2, 0.05],
      [0.75, -2.9],
      [15.6, -3.5],
      [35.8, -3.1],
      [35.8, 0.05],
    ],
    'brindle:#b3a59a'
  )
  strip(
    [
      [16.7, -10],
      [16.2, -22.2],
      [20.6, -22.5],
      [26, -22.8],
      [25.7, -9],
    ],
    'flags:#b5afa6'
  )
  yield
  lowWall(k, verandaWall, verandaWallHigh, scanOf(gaultDark))
  lowWall(k, doverWall, doverWallHigh, scanOf(blue), 0.24)
  yield
  // Pine bench with a high boarded back.
  const face = Math.atan2(
    depot.map([0, 0])[1] - depot.map([1, 0])[1],
    depot.map([1, 0])[0] - depot.map([0, 0])[0]
  )
  const spot = (s: number, d: number, draw: () => void) => {
    const [x, z] = depot.map([s, d])
    terrain(k, () => k.at(x, 0, z, face, draw))
  }
  const n = 3,
    each = (settle.r - settle.l) / n
  for (let i = 0; i < n; i++)
    spot(settle.l + (i + 0.5) * each, -settle.out, () => {
      for (let j = 0; j < 7; j++) k.box(0, 0.33 + j * 0.14, 0, each - 0.02, 0.13, 0.03, 'matte:#b58a58')
      for (const z of [0.13, 0.27, 0.41]) k.box(0, 0.45, z, each - 0.02, 0.035, 0.12, 'matte:#a97f50')
      for (const s of [-1, 1]) {
        k.box(s * (each / 2 - 0.04), 0.62, 0.02, 0.07, 1.26, 0.07, 'matte:#a97f50')
        k.box(s * (each / 2 - 0.04), 0.2, 0.44, 0.07, 0.46, 0.07, 'matte:#a97f50')
      }
    })
  yield
  for (const [s, d] of picnic) {
    spot(s, d, () => table(k))
    yield
  }
  for (const [s, d] of cafe)
    spot(s, d, () => {
      k.box(0, 0.73, 0, 0.68, 0.03, 0.68, steel)
      k.cyl(0, 0.36, 0, 0.03, 0.03, 0.72, steel, 7)
      k.cyl(0, 0.02, 0, 0.22, 0.25, 0.04, steel, 8)
      for (const t of [-1, 1]) {
        const x = t * 0.52
        k.box(x, 0.44, 0, 0.38, 0.025, 0.4, steel)
        k.box(x + t * 0.19, 0.68, 0, 0.02, 0.2, 0.4, steel)
        for (const u of [-1, 1])
          for (const v of [-1, 1])
            k.rod(x + u * 0.17, 0, v * 0.18, x + u * 0.17, u === t ? 0.78 : 0.44, v * 0.18, 0.012, steel, 5)
      }
    })
  yield
  // Shrub in the corner bed of 2018, and flowers at its foot.
  shrub(k, ...depot.map([1.35, -1.75]), 1.75, '#7d9a50')
  shrub(k, ...depot.map([1.1, -0.8]), 0.7, '#6b8648')
  yield
  // Railings on East Road, with an arch over the open gateway.
  for (const line of railings) {
    const [a, b] = line
    along(k, line, Infinity, (size) => {
      for (const y of [0.16, 1.18, gate.high - 0.14]) k.box(0, y, 0, size, 0.045, 0.02, iron)
      const bars = Math.round(length(a, b) / 0.115)
      for (let i = 0; i <= bars; i++) {
        const x = (i / bars - 0.5) * size
        k.box(x, gate.high / 2 + 0.03, 0, 0.018, gate.high - 0.06, 0.018, iron)
        k.cyl(x, gate.high + 0.05, 0, 0.002, 0.02, 0.1, iron, 4)
      }
      for (const s of [-1, 1])
        k.box(s * (size / 2 - 0.03), gate.high / 2 + 0.04, 0, 0.06, gate.high + 0.1, 0.06, iron)
    })
  }
  const [a, b] = gateway,
    w = length(a, b),
    yaw = yawOf(a, b),
    at = frameAt([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], yaw),
    [x, z] = at(0, 0)
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      const spring = gate.high + 0.1,
        n = 12
      for (const r of [w / 2, w / 2 - 0.17])
        for (let i = 0; i < n; i++) {
          const [p, q] = [i, i + 1].map((j) => (Math.PI * j) / n),
            rise = (gate.arch - spring - (w / 2 - r)) / r
          k.rod(
            r * Math.cos(p),
            spring + r * rise * Math.sin(p),
            0,
            r * Math.cos(q),
            spring + r * rise * Math.sin(q),
            0,
            0.017,
            iron,
            5
          )
        }
      // Inner legs, tied to the gate posts at the rails.
      for (const s of [-1, 1]) {
        k.box(s * (w / 2 - 0.17), (spring + 1.18) / 2, 0, 0.022, spring - 1.18, 0.022, iron)
        for (const y of [1.18, gate.high - 0.14]) k.box(s * (w / 2 - 0.085), y, 0, 0.18, 0.03, 0.02, iron)
      }
      for (let i = 1; i < n; i++) {
        const t = (Math.PI * i) / n,
          r = w / 2 - 0.085,
          rise = (gate.arch - spring) / (w / 2)
        k.cyl(r * Math.cos(t), spring + r * rise * Math.sin(t), 0, 0.06, 0.06, 0.018, iron, 8, Math.PI / 2)
      }
    })
  )
}

export default { paint } satisfies Place
