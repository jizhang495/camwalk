import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, side, type Item } from '../regional/catharineParts'
import { black, brown, flatDoor, light, redCourses, tiles } from '../regional/cromartyParts'
import { onFront, type Site } from '../regional/gwydirParts'
import { cromartyRange as plan } from '../regional/rossPlan'
import { P, saddle, vergeLine } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// Cromarty Place, the range that runs back from Ross Street beside the recreation
// ground. Its gable to the street stands a little in front of the longer range. It is on
// the pictures named in cromartyParts.ts: a wide and a narrow window on each floor. The
// long sides and the east end are not on any picture and are estimates.
const eaves = 5.5,
  ridge = 6.95
const { wide, deep } = plan
const mid = deep / 2,
  slope = (ridge - eaves) / mid
const bands: [number, typeof brown][] = [[99, brown]]
const span = (i: Item): Vec2 => [i.from - 0.03, i.to + 0.03]

function wall(k: Kit, s: Site, p: Vec2, q: Vec2, up: Item[], down: Item[], doors: Item[] = [], gable = false) {
  const long = Math.hypot(q[0] - p[0], q[1] - p[1])
  side(
    k,
    s,
    P(p),
    P(q),
    {
      tops: gable
        ? [
            [0, eaves],
            [long / 2, ridge],
            [long, eaves],
          ]
        : eaves,
      bands,
      items: [...up, ...down, ...doors],
    },
    (w) => {
      redCourses(k, w, [...down, ...doors].map(span), up.map(span), eaves, doors.map(span))
      if (gable)
        vergeLine(
          k,
          [
            [-0.22, eaves - slope * 0.22 + 0.05],
            [w / 2, ridge + 0.05],
            [w + 0.22, eaves - slope * 0.22 + 0.05],
          ],
          '#8f4a33'
        )
      else
        for (const x of [0.25, w - 0.25]) {
          const [u, v] = [p[0] + ((q[0] - p[0]) * x) / w, p[1] + (p[1] > mid ? 0.1 : -0.1)]
          downpipe(k, x, s.grade(u, -v), eaves - 0.18, 0.07, black)
        }
    }
  )
}

export default {
  id: 'w129701923',
  name: 'Cromarty Place, rear range',
  partOf: 'w129701924',
  view: [2156.6, 371.4, 2164.7, 368.4, 3],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      const at = (list: [number, number][], low: number, top: number) =>
        list.map(([x, w], i) => light(x, w, low, top, i % 2 > 0))
      // Gable to Ross Street.
      const street: [number, number][] = [
        [1.75, 1.3],
        [3.9, 0.66],
      ]
      wall(k, s, [0, deep], [0, 0], at(street, 3.42, 5), at(street, 0.72, 2.18), [], true)
      // South side. The longer range stands against its west part.
      wall(
        k,
        s,
        [0, 0],
        [wide, 0],
        at(
          [
            [9.6, 1.35],
            [12.9, 0.7],
            [16.2, 1.35],
          ],
          3.42,
          5.02
        ),
        at(
          [
            [9.6, 1.35],
            [16.2, 1.35],
          ],
          0.72,
          2.18
        ),
        [flatDoor(12.9, '#e6e8e6')]
      )
      wall(k, s, [wide, 0], [wide, deep], at([[2.6, 1.35]], 3.42, 5), at([[2.6, 1.35]], 0.72, 2.18), [], true)
      wall(
        k,
        s,
        [wide, deep],
        [0, deep],
        at(
          [
            [2.2, 1.35],
            [5.4, 0.7],
            [8.6, 1.35],
            [12, 1.35],
            [15.6, 0.7],
          ],
          3.42,
          5.02
        ),
        at(
          [
            [2.2, 1.35],
            [8.6, 1.35],
            [12, 1.35],
          ],
          0.72,
          2.18
        ),
        [flatDoor(5.4, '#e6e8e6'), flatDoor(15.6, '#e6e8e6')]
      )
      saddle(k, s, { u: [0, wide], v: [0, deep], eaves, ridge, paint: tiles, crest: true })
    })
    return true
  },
} satisfies BuildingDetail
