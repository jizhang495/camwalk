import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import {
  fences,
  flights,
  frameOfRow,
  lampPier,
  outOf,
  reach,
  runs,
  shrubAt,
  shrubs,
  sideLine,
  sides,
  wide,
} from '../brunswickPlan'
import { along, gardenWall, hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'

// Front gardens of 39 to 71 Maids' Causeway, after the photographs of about 2022 cited in
// maidsBrunswick.ts: spear railings on dwarf walls before Nos 39 to 43 and 49 to 51, clipped hedges
// before Nos 45, 47 and 55 to 61, and a lantern on a brick pier between Nos 71 and 73. Which
// fence stands before Nos 63 to 71 and the planting are estimates.
const iron = 'enamel:#1d2023',
  brickwork = 'stock:#bdb49c',
  cope = 'stone:#a8a08f',
  leaf = '#4f7a35'

/** Spear railings on a dwarf wall with a stone coping. */
function railed(k: Kit, line: Vec2[], base = 0.3, high = 1.12) {
  gardenWall(k, line, base - 0.06, brickwork, cope, 0.24)
  along(k, line, 1.9, (size, _, last) => {
    for (const y of [base + 0.12, high - 0.14]) k.box(0, y, 0, size, 0.028, 0.034, iron)
    const n = Math.max(2, Math.round(size / 0.14))
    for (let i = 0; i < n + (last ? 1 : 0); i++) {
      const x = (i / n - 0.5) * size
      k.box(x, (base + high) / 2, 0, 0.018, high - base, 0.018, iron)
      k.cyl(x, high + 0.035, 0, 0.002, 0.026, 0.09, iron, 4)
    }
  })
  for (const [i, j] of [[0, line.length - 1], [line.length - 1, 0]]) along(k, [line[i], line[j]], 40, (size) => {
    k.box(-size / 2 + 0.03, high / 2 + 0.04, 0, 0.05, high + 0.08, 0.05, iron)
    k.ball(-size / 2 + 0.03, high + 0.13, 0, 0.045, 0.055, 0.045, iron)
  }) // prettier-ignore
}
/** Bars between two thin rails, for the lines between the gardens. */
function thin(k: Kit, line: Vec2[], high: number) {
  along(k, line, 1.7, (size) => {
    for (const y of [0.1, high - 0.08]) k.box(0, y, 0, size, 0.024, 0.028, iron)
    const n = Math.max(2, Math.round(size / 0.15))
    for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * size, high / 2 + 0.02, 0, 0.016, high, 0.016, iron)
  })
}
function pier(k: Kit, [x, z]: Vec2, high: number, wide = 0.36) {
  along(k, [[x - wide / 2, z], [x + wide / 2, z]], 1, () => {
    k.box(0, high / 2 - 0.1, 0, wide, high + 0.2, wide, brickwork)
    k.box(0, high + 0.03, 0, wide + 0.08, 0.07, wide + 0.08, cope)
  }) // prettier-ignore
}
const place: Place = {
  *paint(k) {
    for (const { kind, line, high } of runs) {
      if (kind === 'rails') railed(k, line)
      else {
        gardenWall(k, line, kind === 'wall' ? high - 0.05 : 0.36, brickwork, cope, 0.27)
        if (kind === 'hedge') hedge(k, line, high, 0.52, leaf)
        else for (const p of line) pier(k, p, high + 0.06)
      }
      yield
    }
    for (const s of sides) {
      const line = sideLine(s)
      if (s.kind === 'rails') thin(k, line, s.high)
      else if (s.kind === 'wall') gardenWall(k, line, s.high - 0.04, brickwork, cope, 0.22)
      else hedge(k, line, s.high, 0.46, '#53763a')
      yield
    }
    // Paths of York stone from the gates to the steps, and beds along the walls of the houses.
    for (const [, s] of flights) {
      const at = frameOfRow(s.at),
        half = wide(s) / 2 + 0.02,
        end = reach(s.at, s.x) + 0.16
      pave(k, [at(s.x - half, outOf(s) - 0.05), at(s.x + half, outOf(s) - 0.05), at(s.x + 0.6, end), at(s.x - 0.6, end)], 0.014, 'flags:#c3b7a0') // prettier-ignore
      yield
    }
    for (const { at: name, from, to, gates } of fences) {
      const at = frameOfRow(name),
        [g] = gates.length ? gates : [from]
      for (const [a, b] of [[from + 0.3, g - 0.95], [g + 0.95, to - 0.3]]) if (b - a > 0.6) pave(k, [at(a, 0.06), at(b, 0.06), at(b, 1.15), at(a, 1.15)], 0.008, 'soil:#6d5c49') // prettier-ignore
      yield
    }
    // The path of No 39 leads round the corner to its door.
    const low = frameOfRow('low')
    pave(k, [low(6.8, 2.2), low(7.9, 2.2), low(7.9, reach('low', 7.4) + 0.16), low(6.8, reach('low', 7.4) + 0.16)], 0.014, 'flags:#c3b7a0') // prettier-ignore
    for (const s of shrubs) {
      if (s[0] === 'walk') continue
      const [x, z] = shrubAt(s)
      shrub(k, x, z, s[3], s[4])
    }
    yield
    // Iron gate and a pier with a lantern beside No 71.
    const east = frameOfRow('east'),
      p = east(lampPier[0] + 0.2, 0.25)
    pier(k, p, 2.2, 0.46)
    along(k, [[p[0] - 0.1, p[1]], [p[0] + 0.1, p[1]]], 1, () => {
      k.box(0, 2.33, 0, 0.16, 0.12, 0.16, iron)
      k.cyl(0, 2.6, 0, 0.15, 0.1, 0.4, 'glass:#cfc9a8', 6)
      for (let i = 0; i < 6; i++) k.rod(0.105 * Math.cos((i * Math.PI) / 3), 2.4, 0.105 * Math.sin((i * Math.PI) / 3), 0.155 * Math.cos((i * Math.PI) / 3), 2.8, 0.155 * Math.sin((i * Math.PI) / 3), 0.01, iron, 4) // prettier-ignore
      k.cyl(0, 2.88, 0, 0.03, 0.2, 0.16, iron, 6)
      k.ball(0, 2.99, 0, 0.035, 0.05, 0.035, iron)
    }) // prettier-ignore
    yield
  },
}
export default place
