import { region } from '../../geo/region'
import { terrain, type Kit } from '../kit'
import { roadSection } from './roadSection'
import { strip } from './ruralParts'

type End = [segment: number, metres: number]

// Paired yellow lines on both sides of the surveyed stretch. Use the
// carriageway's mitres at every mapped junction and fitted kerb bend.
// The paint stands 7 mm above the asphalt. Allow 6 cm for each end bar.
export function doubleYellows(k: Kit, id: string, [first, start]: End, [last, end]: End) {
  const road = region.roads.find((f) => f.id === id)!
  terrain(k, () => {
    for (let i = first; i <= last; i++) {
      const section = roadSection(road, i)
      const { d, half, bends = [] } = section
      const from = i === first ? (start + 0.06) / d : 0
      const to = i === last ? (end - 0.06) / d : 1
      const cuts = [from, ...bends.filter((t) => t > from && t < to), to]
      for (const side of [-1, 1]) {
        const mark = (t: number, u: number, near: number, far: number) =>
          strip(k, section, side * (half - near), side * (half - far), 'marking:#d7b653', -0.002, t, u)
        if (i === first) mark(start / d, from, 0.18, 0.45)
        for (let j = 1; j < cuts.length; j++) {
          mark(cuts[j - 1], cuts[j], 0.21, 0.27)
          mark(cuts[j - 1], cuts[j], 0.36, 0.42)
        }
        if (i === last) mark(to, end / d, 0.18, 0.45)
      }
    }
  })
}
