import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { blockPlans, type Wall } from '../homeBlockPlan'
import { roofHeight } from '../homePlan'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { alongParts, pave, sheet, type P3 } from '../placeParts'
import { footWidth, roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { quad } from '../wychfieldParts'
import { courts, ends, lights, north, rails, south, westYaw } from './plans/harrisonCourts'

// Mr Ignavy, 17 April 2022, https://www.geograph.org.uk/photo/7172056.
// The shallow rooflights, ventilators, lamps and gaps in the green
// windbreak are estimated from this south-east view. No photo textures.
const dark = 'enamel:#252926'
const green = 'enamel:#216048'

function siding(k: Kit, wall: Wall, gable: boolean) {
  alongEdge(k, wall.p, wall.q, (w) => {
    // Follow the actual verge and the step where the two roofs overlap.
    // Leave the door reveals and their canopies clear of the sheets.
    for (const { x0, x1, y0, y1 } of wall.stretches) {
      const top = (x: number) => y0 + ((x - x0) * (y1 - y0)) / (x1 - x0) - 0.12
      const panel = (l: number, r: number, base: number) =>
        sheet(
          k,
          [
            [l, base, 0.022],
            [r, base, 0.022],
            [r, top(r), 0.022],
            [l, top(l), 0.022],
          ],
          'ribbedMetal:#777c54'
        )
      let left = x0
      for (const { x, w: wide, top: head } of wall.openings) {
        if (x <= x0 || x >= x1) continue
        const half = wide / 2 + 0.1
        panel(left, x - half, 0.17)
        panel(x - half, x + half, head + 0.27)
        left = x + half
      }
      panel(left, x1, 0.17)
    }
    if (!gable) return
    // Plain sign under the ridge and louvred vent near the east corner.
    // The lettering is too small to read.
    k.box(w / 2, 5.92, 0.06, 1.26, 1.27, 0.055, 'enamel:#efefe2')
    quad(k, w / 2 - 0.61, w / 2 + 0.61, 5.3, 5.84, 0.094, '#6ca046')
    k.box(w - 2.55, 2.68, 0.071, 1.09, 1.56, 0.096, 'metal:#8b8e7d')
    for (let i = 0; i < 11; i++) quad(k, w - 3.04, w - 2.06, 2 + i * 0.126, 2.08 + i * 0.126, 0.125, '#45473e')
    k.box(w - 2.55, 3.62, 0.096, 0.25, 0.17, 0.15, 'enamel:#dddcc6')
  })
}

function hall(k: Kit) {
  const { frame, datum, volumes } = blockPlans.get('w143732859')!
  const { walls, parts } = volumes[0]
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      for (const edge of [2, 3]) siding(k, walls.find((w) => w.source.includes(edge))!, edge === 2)
      const wall = walls.find((w) => w.source.includes(3))!
      const { planes } = parts[1]
      alongEdge(k, wall.p, wall.q, (long) => {
        const dx = (wall.q[0] - wall.p[0]) / long
        const dz = (wall.q[1] - wall.p[1]) / long
        // x along the eave, u up the slope. Meet the pitched sheets a
        // few centimetres above the standing seams on the existing roof.
        const point = (x: number, u: number, lift: number): P3 => [
          x,
          roofHeight(planes, [wall.p[0] + dx * x - dz * u, wall.p[1] + dz * x + dx * u]) + lift,
          -u,
        ]
        for (const x of [15.9, 31.9, 47.9]) {
          for (const [a, b] of [
            [1.1, 6.8],
            [6.9, 12.6],
            [12.7, 18.4],
          ]) {
            sheet(
              k,
              [
                point(x - 1.05, a, 0.052),
                point(x + 1.05, a, 0.052),
                point(x + 1.05, b, 0.052),
                point(x - 1.05, b, 0.052),
              ],
              'ribbedMetal:#645f5a'
            )
          }
        }
        for (const x of [13.2, 47]) {
          const [, y] = point(x, 13.8, 0.1)
          k.box(x, y, -13.8, 1.43, 0.44, 1.18, 'metal:#6e6d5d')
          k.box(x, y + 0.23, -13.8, 1.57, 0.1, 1.27, 'enamel:#bdbca9')
        }
      })
    })
  )
}

// Doubles markings at regulation spacing on the four mapped court axes.
function court(k: Kit, { centre, yaw }: (typeof courts)[number]) {
  terrain(k, () =>
    k.at(centre[0], 0, centre[1], yaw, () => {
      const mark = (x: number, z: number, width: number, depth: number) =>
        k.convexGround(
          [
            [x, z],
            [x + width, z],
            [x + width, z + depth],
            [x, z + depth],
          ],
          -0.004,
          'marking:#dedfcc'
        )
      for (const s of [-1, 1]) {
        for (const x of [4.115, 5.485]) mark(s * x - 0.027, -11.885, 0.054, 23.77)
        mark(-5.485, s * 11.885 - 0.035, 10.97, 0.07)
        mark(-4.115, s * 6.4 - 0.027, 8.23, 0.054)
        k.box(s * 6.4, 0.47, 0, 0.075, 1.15, 0.075, green)
      }
      mark(-0.027, -6.4, 0.054, 12.8)
      k.box(0, 0.98, 0, 12.8, 0.06, 0.026, '#dfded2')
      for (let i = 1; i < 8; i++) quad(k, -6.4, 6.4, i * 0.12, i * 0.12 + 0.02, 0, dark)
      for (let i = -31; i <= 31; i++) quad(k, i * 0.2 - 0.008, i * 0.2 + 0.008, 0.08, 0.96, 0, dark)
    })
  )
}

function* fences(k: Kit) {
  for (const line of rails)
    yield* alongParts(k, line, 2.56, (size, _, last) => {
      const half = size / 2
      for (const x of last ? [-half, half] : [-half]) k.box(x, 1.08, 0, 0.071, 2.37, 0.071, dark)
      for (const y of [0.18, 2.05]) k.box(0, y, 0, size, 0.043, 0.045, dark)
      // Turn the blades back inside the 70 mm posts. Seen along
      // the line the returns overlap and close up the distant gaps.
      const n = Math.round(size / 0.14)
      for (let i = 1; i < n; i++) {
        const x = (size * i) / n - half
        quad(k, x - 0.011, x + 0.011, 0.04, 2.22, 0.025, dark)
        k.at(x, 0, 0, Math.PI / 2, () => quad(k, -0.025, 0.033, 0.04, 2.22, 0, dark))
      }
    })
  for (const run of ends)
    yield* alongParts(k, run, 3, (size, _, last) => {
      const half = size / 2
      for (const x of last ? [-half, half] : [-half]) k.box(x, 1.47, 0, 0.058, 3.09, 0.058, green)
      k.box(0, 3, 0, size, 0.043, 0.04, green)
      for (let y = 0.16; y < 3; y += 0.26) quad(k, -half, half, y, y + 0.012, 0, green)
      for (let x = -half + 0.15; x < half; x += 0.17) quad(k, x, x + 0.012, 0.05, 3, 0, green)
    })
  // Dark green fabric below the top wire, open between the two courts.
  yield* alongParts(k, south.slice(0, 2), 2.9, (size, i) => {
    if (i === 0) return
    const gap = i === 5 ? 1.08 : 0
    quad(k, gap - size / 2, size / 2, 0.13, 2.22, 0.033, '#114536')
  })
}

function frontage(k: Kit) {
  const drive = region.roads.find((f) => f.id === 'w4235898')!
  const section = roadSection(drive, 10)
  const { half, d } = section
  // Segment 10 is 200 m long. Resurface only the walks by the hall
  // and the courts. Follow the existing fall to the stone kerb.
  for (const s of [-1, 1]) {
    strip(
      k,
      section,
      s * (half + 0.17),
      s * (half + footWidth(drive)),
      s === 1 ? 'asphalt:#8d8980' : 'asphalt:#bea28c',
      [0.041, 0.073],
      35 / d,
      116 / d
    )
    // The paired edge lines in John Sutton's reverse view, 17 September
    // 2017 (Geograph 5539884), have worn to fragments by April 2022.
    for (const j of [0, 1]) {
      const r = s * (half - 0.2 - 0.12 * j)
      for (let i = 0; i < 70; i++) {
        const start = 35 + i * 1.15 + j * 0.25
        const length = 0.045 + (0.58 * ((13 * i + 2 * s + 11 + j * 7) % 17)) / 17
        strip(k, section, r, r + s * 0.055, 'marking:#ab9457', 0.0005, start / d, (start + length) / d)
      }
    }
  }
}

export default {
  *paint(k) {
    hall(k)
    yield
    terrain(k, () => frontage(k))
    yield
    for (const ring of [north, south]) pave(k, ring, -0.013, 'asphalt:#729256')
    for (const site of courts) {
      court(k, site)
      yield
    }
    for (const [x, z] of lights)
      terrain(k, () =>
        k.at(x, 0, z, westYaw, () => {
          k.cyl(0, 5.24, 0, 0.054, 0.088, 10.7, 'metal:#a9afad', 8)
          k.box(0, 10.6, 0.12, 0.27, 0.19, 0.38, 'metal:#737a76')
          k.box(0, 10.72, 0.29, 0.62, 0.14, 0.61, 'metal:#aeb1a7')
          k.box(0, 10.64, 0.39, 0.52, 0.038, 0.36, '#deded1')
        })
      )
    yield
    yield* fences(k)
  },
} satisfies Place
