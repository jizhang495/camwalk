import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import {
  besideWay,
  bins,
  flights,
  forecourts,
  frameOfFront,
  fronts,
  gardenLine,
  ironRails,
  northHedges,
  outOf,
  railHigh,
  railLine,
  reach,
  runs,
  shrubAt,
  shrubs,
  sideLine,
  sides,
  slopeEnd,
  wideOf,
} from '../maidsRowPlan'
import { along, gardenWall, hedge, pave, shrub } from '../placeParts'
import { pavementMargin } from '../pavementMargin'
import type { Place } from '../placePainters'

// Front gardens on the south side of Maids' Causeway. The photographs of about 2022 cited in
// maidsRow.ts show dwarf walls of old gault brick with stone copings, spear railings, a clipped
// hedge before No 36, York stone paths and loose planting. The cast-iron railings beside the
// road are listed with the raised footway. The council's appraisal has them end at No 62.
// Which house has which fence between Nos 24 and 30 and east of No 50 is an estimate, like the
// planting. The two photographs of Nos 27 to 33 show gravel, setts and asphalt before the houses.
const iron = 'enamel:#1f2326',
  brickwork = 'stock:#b9b2a0',
  cope = 'stone:#a29d8c'
type Corner = [Vec2, Vec2, Vec2, Vec2]

/** Spear railings on a dwarf wall with a stone coping. A pier closes each end. */
function railed(k: Kit, line: Vec2[], base = 0.42, high = 1.12, piers = true) {
  gardenWall(k, line, base - 0.06, brickwork, cope, 0.26)
  along(k, line, 1.9, (size, _, last) => {
    for (const y of [base + 0.12, high - 0.14]) k.box(0, y, 0, size, 0.028, 0.034, iron)
    const n = Math.max(2, Math.round(size / 0.135))
    for (let i = 0; i < n + (last ? 1 : 0); i++) {
      const x = (i / n - 0.5) * size
      k.box(x, (base + high) / 2, 0, 0.018, high - base, 0.018, iron)
      k.cyl(x, high + 0.035, 0, 0.002, 0.026, 0.09, iron, 4)
    }
  })
  if (piers) for (const p of [line[0], line[line.length - 1]]) pier(k, p, high + 0.02)
}
function pier(k: Kit, [x, z]: Vec2, high: number) {
  along(k, [[x - 0.17, z], [x + 0.17, z]], 1, () => {
    k.box(0, high / 2 - 0.1, 0, 0.36, high + 0.2, 0.36, brickwork)
    k.box(0, high + 0.03, 0, 0.44, 0.07, 0.44, cope)
  })
}
/** Bars between two thin rails, for the lines between the gardens. */
function thin(k: Kit, line: Vec2[], high: number) {
  along(k, line, 1.7, (size) => {
    for (const y of [0.1, high - 0.08]) k.box(0, y, 0, size, 0.024, 0.028, iron)
    const n = Math.max(2, Math.round(size / 0.15))
    for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * size, high / 2 + 0.02, 0, 0.016, high, 0.016, iron)
  })
}
/** Cast posts with a ball and a ring, and two round rails. */
function road(k: Kit, line: Vec2[]) {
  const high = railHigh
  along(k, line, 2.3, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.cyl(x, high / 2 - 0.05, 0, 0.035, 0.05, high, iron, 8)
      k.cyl(x, 0.12, 0, 0.055, 0.075, 0.26, iron, 8)
      for (const y of [0.52, high - 0.12]) k.cyl(x, y, 0, 0.055, 0.055, 0.09, iron, 8)
      k.ball(x, high + 0.03, 0, 0.062, 0.07, 0.062, iron)
    }
    for (const y of [0.52, high - 0.12]) k.rod(-size / 2, y, 0, size / 2, y, 0, 0.02, iron, 6)
  })
}
/** Paving between two distances from the mapped footway, in short pieces. */
function* beside(k: Kit, from: number, to: number, near: (x: number) => number, far: (x: number) => number, finish: string, y = 0.006) {
  const stops = [from]
  for (const bend of [849.8, 892.1]) if (bend > from && bend < to) stops.push(bend)
  stops.push(to)
  for (let j = 1; j < stops.length; j++) {
    const [a, b] = [stops[j - 1], stops[j]],
      n = Math.max(1, Math.ceil((b - a) / 5))
    for (let i = 0; i < n; i++) {
      const [u, v] = [a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n]
      pave(k, [besideWay(u, near(u)), besideWay(v, near(v)), besideWay(v, far(v)), besideWay(u, far(u))], y, finish)
      if (i % 4 === 3) yield
    }
  }
}
const place: Place = {
  *paint(k) {
    // Slabs from the garden walls to the railings, with a cobbled slope down to the road.
    yield* beside(k, 804.5, 933, (x) => railLine(x) - 0.1, (x) => gardenLine(x) + 0.05, 'flags:#b3aea3')
    // The corner of Fair Street, a little lower than the mapped pavements around it.
    pave(k, [besideWay(800.6, -0.8), besideWay(804.5, -1.5), besideWay(804.5, 1.8), besideWay(801.3, 1.8)], 0.004, 'flags:#b3aea3')
    pave(k, [[800.9, -418.2], [801.9, -418.2], [802.05, -414.6], [801.1, -414.6]], 0.004, 'flags:#b3aea3')
    for (const [[a], [b]] of ironRails) yield* beside(k, a, b, slopeEnd, (x) => railLine(x) - 0.1, 'setts:#8d959b')
    for (const { kind, line, high } of runs) {
      if (kind === 'rails') railed(k, line)
      else if (kind === 'wall') {
        gardenWall(k, line, high - 0.05, brickwork, cope, 0.28)
        for (const p of line) pier(k, p, high + 0.08)
      } else {
        gardenWall(k, line, 0.36, 'stone:#c2b7a0', cope, 0.26)
        hedge(k, line, high, 0.55, '#4f7a35')
      }
      yield
    }
    for (const s of sides) {
      const line = sideLine(s)
      if (s.kind === 'rails') thin(k, line, s.high)
      else if (s.kind === 'wall') gardenWall(k, line, s.high - 0.04, brickwork, cope, 0.22)
      else hedge(k, line, s.high, 0.5, '#53763a')
      yield
    }
    for (const line of ironRails) {
      road(k, line)
      yield
    }
    // A path of York stone from each gate to the steps, with gravel on both sides of it.
    for (const [name, s] of flights) {
      const at = frameOfFront(fronts[s.at]),
        half = wideOf(s) / 2 + 0.02,
        end = reach(s.at, s.x) + 0.05
      if (name === 'no48' || name === 'no50') continue
      pave(k, [at(s.x - half, outOf(s) - 0.05), at(s.x + half, outOf(s) - 0.05), at(s.x + 0.62, end), at(s.x - 0.62, end)], 0.014, 'flags:#c3b7a0')
      yield
    }
    const east = frameOfFront(fronts.east),
      out = reach('east', 5.32) + 0.05
    pave(k, [east(3.85, 2.45), east(6.8, 2.45), east(6, out), east(4.7, out)], 0.014, 'flags:#c3b7a0')
    for (const s of shrubs) {
      const [x, z] = shrubAt(s)
      shrub(k, x, z, s[3], s[4])
    }
    yield
    // Beds along the houses.
    for (const [name, l, r] of [
      ['west', 1.1, 4.8],
      ['west', 7.2, 11.2],
      ['west', 13.6, 17.6],
      ['east', 0.6, 3.7],
      ['east', 7, 11.2],
      ['east', 11.8, 15.9],
      ['east', 18, 21.9],
      ['east', 24.2, 28],
      ['east', 30.6, 33.8],
      ['east', 36.2, 41],
    ] as [keyof typeof fronts, number, number][]) {
      const at = frameOfFront(fronts[name])
      const bed: Corner = [at(l, 0.05), at(r, 0.05), at(r, 1.3), at(l, 1.3)]
      pave(k, bed, 0.008, 'soil:#6d5c49')
    }
    yield
    // North side: gravel before Nos 27 and 29, setts before No 31 and asphalt before No 33.
    const [n27, n29, n31, n33] = [fronts.n27, fronts.n29, fronts.n31, fronts.n33].map(frameOfFront)
    pave(k, [n27(4.9, 0), n29(3.0, 0), n29(3.0, 4.6), n27(4.9, 4.6)], 0.008, 'gravel:#a8957c')
    pave(k, [n29(3.0, 0), n29(4.4, 0), n29(4.4, 4.7), n29(3.0, 4.7)], 0.01, 'flags:#b9b0a0')
    pave(k, [n31(0, 0), n31(5.6, 0), n31(6, 4.5), n31(0, 4.8)], 0.01, 'setts:#8b8d8c')
    pave(k, [n33(0.55, 0), n33(6.85, 0), n33(6.85, 4.3), n33(0.5, 4.4)], 0.008, 'asphalt:#74767a')
    // Both run on to the public footway, which stands a little higher.
    pavementMargin(
      k,
      'w36884541',
      -1,
      [
        [25.4, 6.1],
        [31.6, 6.7],
      ],
      'setts:#8b8d8c',
      0.01
    )
    pavementMargin(
      k,
      'w36884541',
      -1,
      [
        [31.6, 6.7],
        [38.75, 7.15],
      ],
      'asphalt:#74767a',
      0.008
    )
    yield
    for (const { line, high, rails } of forecourts) {
      if (rails) {
        gardenWall(k, line, 0.5, 'stock:#c6bb9d', cope, 0.24)
        along(k, line, 2, (size) => {
          for (const y of [0.68, high - 0.05]) k.box(0, y, 0, size, 0.022, 0.026, iron)
          const n = Math.round(size / 0.13)
          for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * size, (0.56 + high) / 2, 0, 0.015, high - 0.56, 0.015, iron)
        })
      } else gardenWall(k, line, high - 0.05, 'stock:#c6bb9d', cope, 0.24)
      yield
    }
    for (const line of northHedges) hedge(k, line, 1.3, 0.6, '#3f6030')
    // Wheeled bins of the city beside the wall of No 31.
    for (const [x, tint] of bins) {
      const p = n31(x, 0.48),
        q = n31(x + 0.1, 0.48)
      along(k, [[p[0] - (q[0] - p[0]), p[1] - (q[1] - p[1])], q], 1, () => {
        k.box(0, 0.5, 0, 0.46, 0.96, 0.54, 'matte:' + tint)
        k.box(0, 1.0, 0.02, 0.5, 0.07, 0.62, 'matte:' + tint)
        for (const s of [-1, 1]) k.cyl(s * 0.2, 0.1, -0.24, 0.1, 0.1, 0.06, '#1c1c1d', 8)
      })
    }
    yield
  },
}
export default place
