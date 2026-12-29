import type { Kit } from '../../kit'
import { raisedFootway } from '../footways'
import { crossingArm } from '../hartingtonPaving'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { shrub } from '../placeParts'
import { profiles, type roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { shrubs } from './plans/hartingtonBend'

// Hartington Grove, looking west in October 2024. Short white strokes
// run along the north kerb past the tree and Hartington Court. There
// are two shorter stretches to the south, one by the telegraph pole.
// The county lists this street in the Morley scheme. Bay limits, dash
// lengths and plant positions are estimates from the mapped approaches.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=OlVH1stxDlATFL6Plqmt-A&heading=259.63&pitch=-6.30&fov=90
// https://www.cambridgeshire.gov.uk/residents/travel-roads-and-parking/parking-services/resident-parking-schemes/cambridge-resident-parking-schemes (26 December 2026)

type Section = ReturnType<typeof roadSection>
// Metres from Hills Road. Keep the garage drive w213140746 clear at
// 82 m. Keep one sequence over the second bend, at 103.34 m.
const bays: [side: number, from: number, to: number][] = [
  [-1, 41.95, 75.69],
  [-1, 88.34, 121.78],
  [1, 57.9, 64.78],
  [1, 104.08, 110.94],
]
function markings(k: Kit, section: Section, start: number) {
  const { d, half } = section
  function mark(a: number, b: number, l: number, r: number) {
    const t = Math.max(0, (a - start) / d),
      u = Math.min(1, (b - start) / d)
    if (u > t) strip(k, section, l, r, 'marking:#e5e2d5', -0.002, t, u)
  }
  for (const [side, from, to] of bays) {
    if (to <= start || from >= start + d) continue
    const edge = side * (half - 2.04)
    const span = to - from - 0.71
    const intervals = Math.round(span / 1.2)
    for (let i = 0; i <= intervals; i++) {
      const s = from + 0.055 + (span * i) / intervals
      mark(s, s + 0.6, edge - 0.0275, edge + 0.0275)
    }
    for (const s of [from, to - 0.055]) {
      mark(s, s + 0.055, edge - side * 0.0275, edge + side * 0.59)
      mark(s, s + 0.055, side * (half - 0.77), side * (half - 0.16))
    }
  }
}

export default {
  ribbon(k, f, i, section) {
    streetParking(k, f.id, i)
    if (i === 2) crossingArm(k, f.id, section, 'asphalt:#c6c1b7')
    else strip(k, section, -section.half, section.half, 'asphalt:#c6c1b7', -0.009)
    markings(k, section, profiles.get(f)!.stations[i])

    // The end by Rock Road leaves the study. Split only the rendering
    // of the last walk at the service entrance w1464095032. Reuse the
    // raised surfaces, drops and edge walls on both sides of the join.
    const end = 123.2 / section.d
    const part = i === 2 ? { ...section, bends: [...(section.bends ?? []), end] } : section
    const limit = i === 2 ? section.point(end, 0, 0)[0] : Infinity
    for (const side of [-1, 1])
      raisedFootway(f, i, side, part, {
        tri(a, b, c, finish, uv) {
          if (finish.startsWith('pavement:') && (a[0] + b[0] + c[0]) / 3 < limit)
            k.tri(a, b, c, 'asphalt:#aaa6a0')
          else k.tri(a, b, c, finish, uv)
        },
        groundWall: k.groundWall?.bind(k),
      })
  },
  *paint(k) {
    for (const plant of shrubs) {
      shrub(k, ...plant)
      yield
    }
  },
} satisfies Place
